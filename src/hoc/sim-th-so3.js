/* Số có ba chữ số: tấm trăm, thanh chục, ô đơn vị */
moPhong({a:2,x:35,dap:[[4,78],[3,5],[9,0]],oa:v=>v+' trăm',ox:v=>v,
  ve(a,k){const [c,d]=[Math.floor(k/10),k%10],n=a*100+k,z=5;let s='';const o=(x,y,w,h,m)=>{let t=tO(x,y,w*z,h*z,m,.45);for(let i=1;i<w;i++)t+=`<path d="M${x+i*z} ${y}V${y+h*z}" stroke="var(--ink)" stroke-width=".35"/>`;for(let i=1;i<h;i++)t+=`<path d="M${x} ${y+i*z}H${x+w*z}" stroke="var(--ink)" stroke-width=".35"/>`;return t};
    for(let i=0;i<a;i++)s+=o(12+(i%3)*56,34+Math.floor(i/3)*56,10,10,'accent');for(let i=0;i<c;i++)s+=o(192+(i%5)*13,34+Math.floor(i/5)*62,1,10,'ok');for(let i=0;i<d;i++)s+=tO(272+(i%3)*18,34+Math.floor(i/3)*18,10,10,'pen',.6);
    s+=tT(94,22,'Trăm','')+tT(222,22,'Chục','')+tT(295,22,'Đơn vị','')+tT(94,232,a,'n','style="font-size:24px"')+tT(222,232,c,'n','style="font-size:24px"')+tT(295,232,d,'n','style="font-size:24px"');
    return{svg:s+tT(175,310,n,'n','style="font-size:46px"'),chu:`${n} gồm ${a} trăm, ${c} chục, ${d} đơn vị.<br>${n} = <b>${[a*100,c*10,d].filter(Boolean).join(' + ')}</b>.${c?'':'<br>Hàng chục không có gì thì viết 0.'}${n===999?'<br>Thêm 1 nữa là <b>1 000</b>.':''}`}},
  tt:[['Tạo số 478.',(a,k)=>a===4&&k===78],['Tạo số gồm 3 trăm và 5 đơn vị.',(a,k)=>a===3&&k===5],['Tạo số tròn trăm lớn nhất có ba chữ số.',(a,k)=>a===9&&k===0]]});
