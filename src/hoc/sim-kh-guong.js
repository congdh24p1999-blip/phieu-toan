/* Ảnh của vật cao 40 cm qua gương phẳng thẳng đứng, nhìn từ cạnh bên */
moPhong({a:45,x:60,dap:[[30,60],[10,60],[45,40]],oa:v=>v+' cm',ox:v=>v+' cm',
  ve(d,m){const X=175,Y=282,k=2.35,x1=X-d*k,x2=X+d*k,H=40*k,E=[X-68*k,Y-m*k],yT=Y-H,F=y=>{const t=(X-E[0])/(x2-E[0]);return E[1]+(y-E[1])*t};let s=lNen(8,342,Y);
    s+=`<rect x="${X}" y="50" width="6" height="${Y-50}" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:1.5"/>`;for(let y=58;y<Y;y+=14)s+=lT(X+6,y,X+13,y+7,'l');
    s+=lM(x1,Y,H,90,'pen')+`<g opacity=".55">`+lM(x2,Y,H,90,'pen')+'</g>'+lC(x1+(x1-E[0]<30?14:0),yT-10,'vật','pen')+lC(x2,yT-10,'ảnh','muted');
    for(const y of [yT,Y-4]){const g=F(y);s+=lT(x1,y,X,g,'d')+lT(X,g,E[0],E[1],'d')+lT(X,g,x2,y,'t',lK)}
    s+=`<path class="t" style="stroke:var(--ink);fill:var(--surface)" d="M${E[0]-11} ${E[1].toFixed(1)}q11 -12 22 0q-11 12 -22 0z"/><circle cx="${E[0]+2}" cy="${E[1].toFixed(1)}" r="4" fill="var(--ink)"/>`+lC(E[0]+2,E[1]-15,'mắt','ink');
    s+=lT(x1,Y+22,X,Y+22,'t')+lT(X,Y+22,x2,Y+22,'t')+[x1,X,x2].map(x=>lT(x,Y+16,x,Y+28,'t')).join('')+(d>=25?lC((x1+X)/2,Y+46,d+' cm','pen')+lC((x2+X)/2,Y+46,d+' cm','muted'):lC(X,Y+46,d+' cm mỗi bên','pen'));
    s+=lD(360,`Vật cách ảnh 2 · ${d} = ${2*d} cm`,'accent',17)+lD(385,'Ảnh cao 40 cm, bằng vật','ink',15);
    return{svg:s,chu:m===40?'Mắt ngang với đỉnh vật: tia từ đỉnh vật nằm ngang, tới gương <b>vuông góc</b> nhưng vẫn quay lại mắt.':'Mắt nhận tia phản xạ như thể nó đi từ ảnh ở sau gương. Dời mắt thì <b>ảnh vẫn ở chỗ cũ</b>.'}},
  tt:[['Dời vật để vật cách ảnh 60 cm.',d=>d===30],['Làm cho ảnh gần gương nhất.',d=>d===10],['Dời mắt mà giữ vật cách gương 45 cm: đưa mắt cao ngang đỉnh vật.',(d,m)=>d===45&&m===40]]});
