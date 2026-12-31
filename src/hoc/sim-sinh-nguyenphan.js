{const M=['accent','pen','ok','ink'],K=['Kì trung gian','Kì đầu','Kì giữa','Kì sau','Kì cuối'],
/* NST: kep = hai chromatid, dài h, nghiêng g */
nst=(x,y,h,m,kep,g=0)=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${g})" style="stroke:var(--${m});stroke-width:6;stroke-linecap:round;fill:none">${kep?`<path d="M-5 ${-h/2}Q0 0 -5 ${h/2}M5 ${-h/2}Q0 0 5 ${h/2}"/>`:`<path d="M0 ${-h/2}V${h/2}"/>`}<circle r="3.5" style="fill:var(--surface);stroke:var(--ink);stroke-width:1.5"/></g>`;
moPhong({a:4,x:0,dap:[[4,2],[6,3],[8,4]],oa:v=>'2n = '+v,ox:v=>K[v],
  ve(n,k){const y0=135;let s='';const H=i=>34-6*(i>>1),E=(cx,rx,ry)=>`<ellipse cx="${cx}" cy="${y0}" rx="${rx}" ry="${ry}" style="fill:var(--accent-soft);stroke:var(--muted);stroke-width:2"/>`;
    if(k<4)s+=E(175,k===3?150:118,100);else s+=E(95,76,92)+E(255,76,92);
    if(k<2)s+=`<circle cx="175" cy="${y0}" r="68" style="fill:var(--surface);stroke:var(--muted);stroke-width:2${k?';stroke-dasharray:7 7':''}"/>`;
    if(k===4)s+=[95,255].map(x=>`<circle cx="${x}" cy="${y0}" r="52" style="fill:var(--surface);stroke:var(--muted);stroke-width:2"/>`).join('');
    const cot=i=>y0+(i-(n-1)/2)*(172/n);
    if(k===2||k===3)for(let i=0;i<n;i++){const y=cot(i);s+=k===2?lT(66,y0,175,y,'l')+lT(284,y0,175,y,'l'):lT(34,y0,95,y,'l')+lT(316,y0,255,y,'l')}
    for(let i=0;i<n;i++){const g=i*360/n,[c,d]=simD(g),h=H(i),m=M[i>>1];
      if(k===0)s+=`<path d="M${(175+40*c-14).toFixed(1)} ${(y0+40*d).toFixed(1)}q7 -14 14 0t14 0" style="stroke:var(--${m});stroke-width:2;fill:none"/><path d="M${(175+40*c-14).toFixed(1)} ${(y0+40*d+5).toFixed(1)}q7 -14 14 0t14 0" style="stroke:var(--${m});stroke-width:2;fill:none"/>`;
      else if(k===1)s+=nst(175+42*c,y0+42*d,h*.85,m,1,g);
      else if(k===2)s+=nst(175,cot(i),Math.min(h,150/n+8),m,1,90);
      else if(k===3)s+=nst(100,cot(i),h*.8,m,0,62)+nst(250,cot(i),h*.8,m,0,-62);
      else s+=nst(95+30*c,y0+30*d,h*.6,m,0,g)+nst(255+30*c,y0+30*d,h*.6,m,0,g)}
    const don=k===3?2*n:k===4?n:0,kp=k<3?n:0,R=[['NST',kp?`${kp} kép`:`${don} đơn`],['Chromatid',kp?2*n:0],['Tâm động',kp||don]];
    s+=R.map(([t,v],i)=>`<text x="${66+i*110}" y="272" text-anchor="middle">${t}</text>`+lC(66+i*110,296,v,'accent')).join('');
    return{svg:s+lD(334,k===4?'Kì cuối: tính cho mỗi tế bào con':K[k]+(k===0?' (sau khi DNA nhân đôi)':''),'ink',16)+`<text x="14" y="362">${['NST ở dạng sợi mảnh, đã nhân đôi.','NST co xoắn, màng nhân tiêu biến.','NST kép xếp một hàng ở mặt phẳng xích đạo.','Chromatid tách nhau, đi về hai cực.','Màng nhân hình thành, tế bào chất phân chia.'][k]}</text>`,
      chu:k===4?`Hai tế bào con đều có <b>2n = ${n}</b> NST, giống tế bào mẹ.`:k===3?`Mỗi NST kép tách thành hai NST đơn nên lúc này tế bào có <b>4n = ${2*n}</b> NST đơn.`:`Tế bào có ${n} NST kép, mỗi NST kép gồm 2 chromatid dính nhau ở tâm động. Hai màu giống nhau là một cặp tương đồng.`}},
  tt:[['Với 2n = 4, đưa về kì dễ đếm NST nhất.',(n,k)=>n===4&&k===2],['Tìm lúc tế bào có 12 NST đơn.',(n,k)=>k===3&&n===6],['Với 2n = 8, xem số NST của mỗi tế bào con.',(n,k)=>n===8&&k===4]]});}
