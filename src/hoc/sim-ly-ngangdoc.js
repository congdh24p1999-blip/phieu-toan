/* Sóng ngang và sóng dọc: T = 1 s, bước sóng 100 (đơn vị hình) */
moPhong({a:8,x:0,dap:[[8,.25],[8,1],[14,1]],oa:v=>v+' mm',ox:v=>simSo(v,2)+' s',
  ve(A,t){const X=20,Y=96,Z=246,L=100,u=p=>A*Math.sin(2*Math.PI*(t-p/L)),n=31;let s='',q='';
    for(let i=0;i<=n;i++){const p=i*10,d=i===10;s+=(d?lT(X+p,Y-38,X+p,Y+38,'t','stroke-dasharray="3 4"'):'')+`<circle cx="${X+p}" cy="${(Y-2.2*u(p)).toFixed(1)}" r="${d?8:4}" fill="var(--${d?'pen':'accent'})"/>`}
    for(let i=0;i<=62;i++){const p=i*5,d=i===20;q+=`<path d="M${(X+p+u(p)).toFixed(1)} ${Z-24}v48" style="stroke:var(--${d?'pen':'accent'});stroke-width:${d?5:1.8}"/>`}
    let e='';for(let k=-3;k<=3;k++){const p=L*(t-k);if(p>=12&&p<=300)e+=lC(X+p,Z+44,'nén','ok')}
    const r=u(100);
    return{svg:lC(14,28,'Sóng ngang','ink','start')+lT(X,Y,X+310,Y,'l')+s+lC(14,186,'Sóng dọc','ink','start')+q+e+lT(X+100,Z-38,X+100,Z-28,'t')+lM(230,28,80,0,'muted')+lC(224,33,'truyền','muted','end')+(Math.abs(r)>.5?lM(X+100,Z-34,Math.abs(r)*2,r>0?0:180,'pen'):'')
        +lD(334,'Phần tử đỏ trên dây: đi lên, đi xuống','pen',14)+lD(358,'Vòng đỏ trên lò xo: đi sang phải, sang trái','pen',14)+lD(386,'Hai vùng nén liền nhau cách nhau 1 bước sóng','ok',14),
      chu:gan(t%1,0)?'Vòng đỏ của lò xo đang ở giữa <b>vùng nén</b>.':'Sóng chạy sang phải, còn mỗi phần tử chỉ dao động <b>quanh chỗ của nó</b>.'}},
  tt:[['Kéo tới lúc phần tử đỏ trên dây lên cao nhất.',(A,t)=>gan(t%1,.25)],['Kéo tới lúc vòng đỏ của lò xo ở giữa một vùng nén.',(A,t)=>t>0&&(gan(t,1)||gan(t,2))],['Chọn biên độ lớn nhất, xem khoảng cách hai vùng nén có đổi không.',A=>A===14]]});
