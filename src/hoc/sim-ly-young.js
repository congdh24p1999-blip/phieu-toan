/* Thí nghiệm Young, D = 2 m */
moPhong({a:.5,x:1,dap:[[.5,.5],[.75,.5],[.6,1]],oa:v=>simSo(v,2)+' μm',ox:v=>simSo(v,2)+' mm',
  ve(l,a){const i=2*l/a,X=175,k=15,Y=184,H=74,mau=['#8a3ffc','#4169ff','#12a7b0','#2fae3a','#e3b505','#f5822a','#e53935','#b3202a'][Math.round((l-.4)/.05)],ten=['tím','chàm','lam','lục','vàng cam','cam','đỏ','đỏ thẫm'][Math.round((l-.4)/.05)];let v='';
    for(let p=-150;p<150;p+=2){const c=Math.cos(Math.PI*(p+1)/k/i)**2;v+=`<rect x="${X+p}" y="${Y}" width="2.2" height="${H}" fill="${mau}" opacity="${c.toFixed(2)}"/>`}
    let b='';for(let n=-9;n<=9;n++)if(Math.abs(n*i)<=9.6&&(i*k>=20||n%5===0))b+=`<text x="${(X+n*i*k).toFixed(1)}" y="${Y+H+17}" text-anchor="middle">${Math.abs(n)}</text>`;
    const s=a*14;
    return{svg:`<rect x="${X-60}" y="28" width="120" height="6" style="fill:var(--ink)"/>`+[-1,1].map(q=>`<rect x="${X+q*s-2.5}" y="27" width="5" height="8" fill="${mau}"/><path d="M${X+q*s} 34L${X-140} ${Y}M${X+q*s} 34L${X+140} ${Y}" style="stroke:${mau};stroke-width:1;opacity:.55"/>`).join('')+lC(X,20,'hai khe','muted')+`<text x="14" y="120">D = 2 m</text>`
        +`<rect x="${X-152}" y="${Y}" width="304" height="${H}" fill="#111"/>`+v+b+`<text x="14" y="${Y+H+34}">bậc của vân sáng</text>`+lT(X,Y-8,X+i*k,Y-8,'d')+lC(X+i*k+8,Y-6,'i','ok','start')
        +lD(326,`Ánh sáng ${ten}`)+lD(352,`Khoảng vân: ${simSo(l,2)} · 2 : ${simSo(a,2)} ${xx(i,2)} ${simSo(i,2)} mm`,'ok',16)+lD(378,`Vân sáng bậc 3: 3 · i ${xx(3*i,2)} ${simSo(3*i,2)} mm`),
      chu:a>=1.5?'Hai khe xa nhau thì vân <b>sít lại</b>, khó quan sát.':l>=.65?'Ánh sáng đỏ có bước sóng dài nên khoảng vân <b>rộng</b>.':'Các vân sáng, vân tối cách đều nhau. Chính giữa luôn là vân sáng.'}},
  tt:[['Làm cho khoảng vân đúng 2 mm.',(l,a)=>gan(2*l/a,2)],['Làm cho các vân thưa nhất.',(l,a)=>gan(l,.75)&&a===.5],['Với bước sóng 0,6 μm, chọn hai khe để vân sáng bậc 3 cách vân trung tâm 3,6 mm.',(l,a)=>gan(l,.6)&&a===1]]});
