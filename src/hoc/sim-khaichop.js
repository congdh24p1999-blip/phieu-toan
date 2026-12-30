/* Gập hình khai triển thành hình chóp tứ giác đều, trung đoạn d = 10 cm */
{
const D=10;
moPhong({a:12,x:0,dap:[[12,100],[16,100],[4,0]],oa:v=>v+' cm',ox:v=>v+'%',
  ve(a,g){const t=g/100,U=8.6,h=Math.sqrt(D*D-a*a/4),th=t*Math.acos(-a/(2*D)),r=a/2,al=t*.5,ph=(90-t*66)*Math.PI/180,cy=210+t*70,
      P=(x,y,z)=>{const X=x*Math.cos(al)-y*Math.sin(al),Y=x*Math.sin(al)+y*Math.cos(al);return[175+X*U*(1+t*.35),cy-(Y*Math.sin(ph)+z*Math.cos(ph))*U*(1+t*.35)]},f=q=>q.map(z=>z.toFixed(1)).join(' '),
      G=[[-r,-r],[r,-r],[r,r],[-r,r]],R=r+D*Math.cos(th),z=D*Math.sin(th),T=[[0,-R],[R,0],[0,R],[-R,0]],dz=[2,3,1,0];
    let s=`<path class="t" style="fill:var(--surface)" d="M${G.map(q=>f(P(q[0],q[1],0))).join('L')}Z"/>`;
    for(const i of dz){const p=G[i],q=G[(i+1)%4],m=[(p[0]+q[0])/2,(p[1]+q[1])/2];s+=`<path class="c" style="fill:var(--accent-soft);fill-opacity:.55" d="M${f(P(...p,0))}L${f(P(...q,0))}L${f(P(...T[i],z))}Z"/>`+(i===0?`<path class="p" d="M${f(P(...m,0))}L${f(P(...T[i],z))}"/>`:'')}
    if(g===100)s+=`<path class="d" style="stroke-dasharray:6 4" d="M${f(P(0,0,0))}L${f(P(0,0,h))}"/>`;
    const k=Number.isInteger(h)?'=':'≈',V=a*a*h/3;
    return{svg:s+`<text x="175" y="412" text-anchor="middle">${g===100?'Đỏ: trung đoạn. Nét đứt: chiều cao':'Đường đỏ: trung đoạn 10 cm'}</text>`,
      chu:`S<sub>xq</sub> = 2 · ${a} · 10 = <b>${20*a}</b> cm² (4 tam giác)<br>S<sub>tp</sub> = ${20*a} + ${a*a} = <b>${20*a+a*a}</b> cm²<br>Chiều cao h ${k} ${simSo(h,2)} cm, V ${Number.isInteger(V)?'=':'≈'} <b>${simSo(V,1)}</b> cm³`}},
  tt:[['Chọn cạnh đáy 12 cm rồi gập hình lại thành hình chóp.',(a,g)=>a===12&&g===100],['Gập thành hình chóp có chiều cao 6 cm.',(a,g)=>a===16&&g===100],['Mở phẳng hình có diện tích xung quanh 80 cm².',(a,g)=>a===4&&g===0]]});
}
