/* Vùng tối và vùng tối không hoàn toàn: vật cản cao 6 cm, màn cách nguồn 60 cm */
moPhong({a:4,x:35,dap:[[0,35],[0,30],[8,50]],oa:v=>v?v+' cm':'rất nhỏ',ox:v=>v+' cm',
  ve(b,d){const w=b/2,h=3,k=60/d,U=h*k-w*(k-1),P=h*k+w*(k-1),X=c=>24+c*5,Y=v=>160-v*7,xd=X(d),xm=X(60);let s=`<rect x="10" y="18" width="330" height="284" rx="8" style="fill:var(--accent-soft)"/>`;
    const D=(p,o)=>`<path d="M${p.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L')}Z" fill="#23303a" fill-opacity="${o}"/>`;
    if(w)s+=D([[xd,Y(h)],[xm,Y(P)],[xm,Y(U)]],.3)+D([[xd,Y(-h)],[xm,Y(-P)],[xm,Y(-U)]],.3);
    s+=D([[xd,Y(h)],[xm,Y(U)],[xm,Y(-U)],[xd,Y(-h)]],.72);
    for(const e of w?[1,-1]:[1])for(const g of [1,-1])s+=lT(X(0),Y(e*w),xd,Y(g*h),'l','style="stroke:#e0a100;stroke-width:1.6"');
    s+=w?`<rect x="${X(0)-7}" y="${Y(w)}" width="8" height="${Y(-w)-Y(w)}" rx="4" fill="#f5b400"/>`:`<circle cx="${X(0)}" cy="${Y(0)}" r="5" fill="#f5b400"/>`;
    s+=`<rect x="${xd-3}" y="${Y(h)}" width="6" height="${Y(-h)-Y(h)}" fill="var(--pen)"/>`+lT(xm,26,xm,294,'t','style="stroke:var(--ink);stroke-width:4"');
    s+=`<text x="16" y="320">nguồn sáng</text>`+`<text x="${xd}" y="320" text-anchor="middle" style="fill:var(--pen)">vật cản</text><text x="338" y="320" text-anchor="end">màn</text>`;
    s+=lD(352,`Vùng tối rộng ${simSo(2*U)} cm`,'ink',17)+lD(377,w?`Vùng tối không hoàn toàn: mỗi bên ${simSo(P-U)} cm`:'Không có vùng tối không hoàn toàn','pen',15);
    return{svg:s,chu:w?'Nguồn sáng rộng: quanh vùng tối có <b>vùng tối không hoàn toàn</b>, chỉ nhận ánh sáng từ một phần của nguồn.':'Nguồn sáng rất nhỏ: chỉ có <b>vùng tối</b>, ranh giới rõ nét.'}},
  tt:[['Tạo bóng có ranh giới rõ nét, chỉ có vùng tối.',b=>b===0],['Dùng nguồn rất nhỏ, làm vùng tối rộng ít nhất 12 cm.',(b,d)=>b===0&&d<=30],['Nguồn rộng 8 cm, dời vật để vùng tối rộng hơn 5 cm.',(b,d)=>b===8&&d>40]]});
