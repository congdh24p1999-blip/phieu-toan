{const pH=(C,V)=>{const n=C*10-.1*V,T=10+V;return Math.abs(n)<1e-9?7:n>0?-Math.log10(n/T):14+Math.log10(-n/T)};
moPhong({a:.1,x:0,dap:[[.1,10],[.05,5],[.15,15]],oa:v=>simSo(v,2)+' M',ox:v=>simSo(v)+' mL',
  ve(C,V){const p=pH(C,V),hong=p>8.2,td=Math.abs(p-7)<1e-6,X=v=>150+v*9.2,Y=v=>250-v*15;let s='';
    s+=`<rect x="58" y="10" width="12" height="106" style="fill:none;stroke:var(--muted);stroke-width:1.5"/><rect x="59" y="${(12+V*5).toFixed(1)}" width="10" height="${(103-V*5).toFixed(1)}" fill="var(--accent-soft)"/><path class="t" d="M64 116v14"/>`+(V<20?`<circle cx="64" cy="140" r="3" fill="var(--accent)"/>`:'');
    const h=70-V*1.6,yy=170+h,w=16+(yy-170)*.46;
    s+=`<path d="M${(64-w).toFixed(1)} ${yy.toFixed(1)}L16 262H112L${(64+w).toFixed(1)} ${yy.toFixed(1)}Z" style="fill:var(--${hong?'pen':'accent-soft'});opacity:${hong?.45:1}"/><path class="t" d="M50 150V172L14 264H114L78 172V150"/>`;
    s+=lTr(150,250,190,222,'','')+lC(236,16,'pH','muted')+lT(150,Y(7),334,Y(7),'l',lK)+[0,5,10,15,20].map(v=>`<text x="${X(v)}" y="266" text-anchor="middle">${v}</text>`).join('')+[7,14].map(v=>`<text x="144" y="${Y(v)+5}" text-anchor="end">${v}</text>`).join('')+lC(242,284,'mL NaOH','muted');
    s+=lDt(v=>pH(C,v),0,20,X,Y)+`<circle cx="${X(V).toFixed(1)}" cy="${Y(p).toFixed(1)}" r="6" fill="var(--pen)"/>`;
    return{svg:s+lD(320,`pH = ${simSo(p,1)}`,'ink',19)+lD(348,`HCl ban đầu: ${simSo(C*10,1)} mmol; đã thêm ${simSo(V*.1,2)} mmol NaOH`,'ink',13.5)+lD(376,td?'Điểm tương đương':hong?'Màu hồng: NaOH đã dư':'Không màu: còn HCl',td?'ok':hong?'pen':'accent',16),
      chu:td?`Acid và base <b>vừa hết</b>: ${simSo(C,2)} · 10 = 0,1 · ${simSo(V)}. Thêm một chút nữa là dung dịch chuyển hồng, ta dừng chuẩn độ ở đó.`:Math.abs(C*100-V)<=1?'Quanh điểm tương đương, pH <b>nhảy vọt</b>: chỉ một chút NaOH cũng làm chỉ thị đổi màu.':'Xa điểm tương đương, pH thay đổi rất chậm.'}},
  tt:[['HCl 0,1 M: tìm thể tích NaOH vừa đủ trung hoà.',(C,V)=>gan(C,.1)&&V===10],['HCl 0,05 M: tìm thể tích NaOH vừa đủ trung hoà.',(C,V)=>gan(C,.05)&&V===5],['HCl 0,15 M: tìm thể tích NaOH vừa đủ trung hoà.',(C,V)=>gan(C,.15)&&V===15]]});}
