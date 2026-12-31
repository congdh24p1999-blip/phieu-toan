/* E = E0cos(2π(ft − x/λ)); E thẳng đứng, B vẽ xiên (hướng ra phía người xem là xuống dưới, sang trái) */
moPhong({a:100,x:0,dap:[[150,0],[300,0],[100,10]],oa:v=>v+' MHz',ox:v=>simSo(v)+' ns',
  ve(f,t){const la=300/f,X=52,Y=150,k=44,P=x=>Math.cos(2*Math.PI*(f*t/1000-x/la)),a=78,b=52;let e='',q='',s='';
    for(let i=0;i<=24;i++){const x=i*.25,p=P(x),u=X+x*k;e+=lT(u,Y,u,Y-a*p,'l','style="stroke:var(--pen);stroke-width:1.4"');q+=lT(u,Y,u-b*.75*p,Y+b*.75*p,'l','style="stroke:var(--accent);stroke-width:1.4"')}
    const D=g=>{let d='';for(let i=0;i<=200;i++){const x=i*.03,[u,v]=g(x,P(x));d+=(i?'L':'M')+u.toFixed(1)+' '+v.toFixed(1)}return d},p0=P(0),L=la*k;
    for(let i=0;i<=6;i++)s+=lT(X+i*k,262,X+i*k,268,'t')+`<text x="${X+i*k}" y="284" text-anchor="middle">${i}</text>`;
    return{svg:q+`<path class="c" d="${D((x,p)=>[X+x*k-b*.75*p,Y+b*.75*p])}"/>`+e+`<path class="p" d="${D((x,p)=>[X+x*k,Y-a*p])}"/>`+lT(X-8,Y,330,Y,'t')+lM(318,Y,22,0,'muted')+lC(330,Y+24,'c','muted')+lM(X,Y,a*Math.abs(p0),p0>0?90:-90,'pen')+lM(X,Y,b*1.06*Math.abs(p0),p0>0?225:45,'accent')+`<circle cx="${X}" cy="${Y}" r="5" fill="var(--ink)"/>`+lC(X-16,Y+4,'O','ink')
        +`<text x="80" y="50" style="fill:var(--pen);font-weight:700">điện trường E</text><text x="196" y="50" style="fill:var(--accent);font-weight:700">từ trường B</text>`
        +lT(X,262,X+6*k,262,'t')+s+`<text x="336" y="284" text-anchor="end">m</text>`+lT(X,306,X+L,306,'d')+lT(X,300,X,312,'d')+lT(X+L,300,X+L,312,'d')+(L>150?lC(X+L/2,328,'bước sóng','ok'):lC(X+L+10,311,'bước sóng','ok','start'))
        +lD(362,`λ = c : f ${xx(la,2)} ${simSo(la,2)} m`,'ok',16)+lD(388,`Tại O: E ${xx(p0,2)} ${simSo(p0,2)} E₀, B ${xx(p0,2)} ${simSo(p0,2)} B₀`,'ink',16),
      chu:'Tại mỗi điểm, E và B <b>vuông góc</b> nhau nhưng cùng lớn, cùng nhỏ, cùng đổi chiều: chúng <b>cùng pha</b>. Tần số càng lớn thì bước sóng càng ngắn.'}},
  tt:[['Chọn tần số để bước sóng bằng 2 m.',f=>f===150],['Chọn tần số để bước sóng bằng 1 m.',f=>f===300],['Sau lúc t = 0, tìm lúc điện trường tại O lại hướng lên và cực đại.',(f,t)=>t>0&&gan((f*t/1000)%1,0)]]});
