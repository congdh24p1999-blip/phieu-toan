/* Tổng hợp hai lực đồng quy, F1 = 6 N */
moPhong({a:60,x:5,dap:[[90,8],[120,6],[180,6]],oa:v=>v+'°',ox:v=>v+' N',
  ve(g,b){const k=22,[c,s]=simD(g),ox=g>90?178:36,oy=286,F=Math.sqrt(Math.max(0,36+b*b+12*b*c)),fx=6+b*c,fy=-b*s,gf=Math.atan2(fy,fx)*180/Math.PI,lech=g===0||g===180?-9:0;
    return{svg:(g%180?`<path class="l" stroke-dasharray="6 5" d="M${ox+6*k} ${oy}L${(ox+fx*k).toFixed(1)} ${(oy-fy*k).toFixed(1)}L${(ox+b*c*k).toFixed(1)} ${(oy-fy*k).toFixed(1)}"/><path class="t" d="${simCung(ox,oy,24,0,g)}"/>`:'')+(F>.05?lM(ox,oy+(lech?12:0),F*k,gf,'pen','F'):'')+lM(ox,oy,6*k,0,'accent','F₁')+lM(ox,oy+lech,b*k,g,'ok','F₂')+`<circle cx="${ox}" cy="${oy}" r="5" fill="var(--ink)"/>`
        +lD(350,`F₁ = 6 N, F₂ = ${b} N, góc ${g}°`)+lD(378,`Hợp lực F ${xx(F)} ${simSo(F)} N`,'pen',17),
      chu:g===0?`Cùng hướng: F = 6 + ${b} = <b>${6+b} N</b>, lớn nhất.`:g===180?`Ngược hướng: F = │6 − ${b}│ = <b>${Math.abs(6-b)} N</b>, nhỏ nhất.`:g===90?`Vuông góc: F = √(6² + ${b}²) ${xx(F)} <b>${simSo(F)} N</b>.`:`F luôn nằm giữa ${Math.abs(6-b)} N và ${6+b} N. Góc càng lớn, hợp lực càng nhỏ.`}},
  tt:[['Đặt hai lực vuông góc sao cho hợp lực đúng 10 N.',(g,b)=>g===90&&b===8],['Cho F₂ = 6 N, tìm góc để hợp lực cũng bằng 6 N.',(g,b)=>g===120&&b===6],['Làm cho hai lực cân bằng nhau.',(g,b)=>g===180&&b===6]]});
