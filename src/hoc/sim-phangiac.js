/* Đường phân giác AD của tam giác ABC, BC = 10 cm: đổi AB, AC, so DB : DC với AB : AC */
{
moPhong({a:6,x:9,dap:[[8,8],[6,12],[12,8]],oa:v=>v+' cm',ox:v=>v+' cm',chan:(b,c)=>[b,Math.min(b+9,Math.max(Math.abs(b-10)+1,c))],
  ve(b,c){const u=(b*b+100-c*c)/20,h=Math.sqrt(Math.max(0,b*b-u*u)),x0=Math.min(0,u),x1=Math.max(10,u),k=Math.min(24,290/(x1-x0),290/h),X=v=>30+(v-x0)*k,Y=v=>350-v*k,d=10*b/(b+c),f=(x,y)=>`${X(x).toFixed(1)} ${Y(y).toFixed(1)}`,n=(x,y,t,dx,dy)=>`<text class="n" x="${(X(x)+dx).toFixed(1)}" y="${(Y(y)+dy).toFixed(1)}" text-anchor="middle">${t}</text>`;
    return{svg:`<path d="M${f(u,h)}L${f(0,0)}L${f(d,0)}Z" style="fill:var(--accent-soft)"/><path class="t" d="M${f(u,h)}L${f(0,0)}L${f(10,0)}Z"/><path class="c" d="M${f(u,h)}L${f(d,0)}"/><path class="d" d="M${f(0,0)}L${f(d,0)}"/><path class="p" d="M${f(d,0)}L${f(10,0)}"/>${n(u,h,'A',0,-10)}${n(0,0,'B',-8,20)}${n(10,0,'C',8,20)}${n(d,0,'D',0,20)}<text x="175" y="400" text-anchor="middle">AD là tia phân giác của góc A, BC = 10 cm</text>`,
      chu:`AB : AC = ${b} : ${c} ≈ <b>${simSo(b/c,2)}</b><br>DB ≈ ${simSo(d,2)} cm, DC ≈ ${simSo(10-d,2)} cm: DB : DC ≈ <b>${simSo(b/c,2)}</b>`}},
  tt:[['Kéo để D là trung điểm của BC. Tam giác ABC khi đó có gì đặc biệt?',(b,c)=>b===c],['Kéo để DC dài gấp đôi DB.',(b,c)=>c===2*b],['Tìm AB, AC để DB = 6 cm.',(b,c)=>2*b===3*c]]});
}
