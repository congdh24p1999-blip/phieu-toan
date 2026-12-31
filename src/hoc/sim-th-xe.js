/* Quãng đường = vận tốc × thời gian */
moPhong({a:40,x:0,dap:[[40,3],[60,2.5],[50,4]],oa:v=>v+' km/h',ox:v=>tN(v)+' giờ',
  ve(v,t){const s0=v*t,X=k=>28+k*.84,x=X(s0);let s=tL(18,230,340,230,'t','style="stroke-width:4"');for(let k=0;k<=350;k+=50)s+=tL(X(k),230,X(k),242,'t')+tT(X(k),260,k,'');
    for(let i=1;i<=Math.floor(t);i++)s+=`<path class="p" style="stroke-width:1.8" d="M${X(v*(i-1))} 290Q${X(v*(i-.5))} 318 ${X(v*i)} 290"/>`+tT(X(v*(i-.5)),326,'1 giờ','');
    s+=`<g transform="translate(${(x-22).toFixed(1)} 194)"><path d="M2 26V14l8 -2 7 -10h16l7 10 6 3v11z" fill="var(--accent)"/><circle cx="13" cy="28" r="6" fill="var(--ink)"/><circle cx="36" cy="28" r="6" fill="var(--ink)"/></g>`+tT(Math.max(60,Math.min(290,x)),180,tN(s0)+' km');
    return{svg:s,chu:`Mỗi giờ xe đi được ${v} km.<br>Sau ${tN(t)} giờ: ${v} × ${tN(t)} = <b>${tN(s0)} km</b>.${t?`<br>Ngược lại: ${tN(s0)} : ${tN(t)} = ${v} (km/h).`:''}`}},
  tt:[['Xe chạy 40 km/h trong 3 giờ. Đi được bao nhiêu ki-lô-mét?',(v,t)=>v===40&&t===3],['Xe chạy 60 km/h thì sau bao lâu đi được 150 km?',(v,t)=>v===60&&t===2.5],['Xe đi 200 km hết 4 giờ. Tìm vận tốc.',(v,t)=>v===50&&t===4]]});
