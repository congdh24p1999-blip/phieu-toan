/* Bình phương của một tổng: hình vuông cạnh a + b chia thành bốn phần a², ab, ab, b² */
{
const M=(s,c)=>`<tspan style="fill:var(--${c})">${s}</tspan>`;
moPhong({a:5,x:2,dap:[[4,4],[7,1],[6,3]],
  ve(a,b){const k=300/(a+b),x0=30,y0=70,A=a*k,B=b*k,o=(x,y,w,h,m,t)=>`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" style="fill:${m};stroke:var(--ink);stroke-width:1.5"/>${Math.min(w,h)>16?`<text class="n" x="${(x+w/2).toFixed(1)}" y="${(y+h/2+6).toFixed(1)}" text-anchor="middle"${Math.min(w,h)<34?' style="font-size:12px"':''}>${t}</text>`:''}`;
    return{svg:o(x0,y0,A,A,'var(--accent-soft)','a²')+o(x0+A,y0,B,A,'color-mix(in srgb,var(--ok) 28%,transparent)','ab')+o(x0,y0+A,A,B,'color-mix(in srgb,var(--ok) 28%,transparent)','ab')+o(x0+A,y0+A,B,B,'color-mix(in srgb,var(--pen) 28%,transparent)','b²')
        +`<text class="n" x="${(x0+A/2).toFixed(1)}" y="${y0-10}" text-anchor="middle">a = ${a}</text><text class="n" x="${(x0+A+B/2).toFixed(1)}" y="${y0-(B<60?30:10)}" text-anchor="middle">b = ${b}</text><text x="180" y="400" text-anchor="middle">Cạnh hình vuông lớn: a + b = ${a+b}</text>`,
      chu:`Cả hình: (a + b)² = ${a+b}² = <b>${(a+b)**2}</b><br>Bốn phần: a² + 2ab + b² = ${a*a} + ${2*a*b} + ${b*b} = <b>${(a+b)**2}</b><br>Chỉ lấy a² + b² = ${a*a+b*b} thì thiếu ${2*a*b}, đúng bằng 2ab.`}},
  tt:[['Kéo để bốn phần có diện tích bằng nhau. Khi đó a và b thế nào?',(a,b)=>a===b],['Tạo hình vuông có cạnh 8 mà b = 1. Phần 2ab là bao nhiêu?',(a,b)=>a===7&&b===1],['Tìm a, b để a² + b² = 45.',(a,b)=>a*a+b*b===45]]});
}
