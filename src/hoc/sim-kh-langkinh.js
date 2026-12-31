const LK_MAU=[['đỏ','#d62828'],['da cam','#f08a24'],['vàng','#d9b310'],['lục','#2f9e44'],['lam','#1c8fd6'],['chàm','#3949ab'],['tím','#8e3fc0']];
moPhong({a:40,x:0,dap:[[50,0],[50,1],[50,7]],oa:v=>v+'°',ox:v=>v?LK_MAU[v-1][0]:'không dùng',
  ve(A,k){const h=170,w=h*Math.tan(A*Math.PI/360),X=150,T=60,B=T+h;let s=`<path d="M${X} ${T}L${(X-w).toFixed(1)} ${B}H${(X+w).toFixed(1)}Z" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:2"/>`+lC(X,T-10,'A','ink');
    const y=T+h*.55,p=w*.55,vao=[X-p,y+4],ra=[X+p,y+4+A*.12],goc=A*.55;   /* tia trong lăng kính gần song song với đáy */
    s+=lT(14,vao[1]+38,vao[0],vao[1],'l',k?`style="stroke:${LK_MAU[k-1][1]};stroke-width:5"`:'style="stroke:var(--ink);stroke-width:5"')+lC(12,vao[1]+58,k?'ánh sáng '+LK_MAU[k-1][0]:'ánh sáng trắng','muted','start');
    const D=[];LK_MAU.forEach(([t,m],j)=>{if(k&&k-1!==j)return;const g=goc*.6+j*A*.085,x2=326,y2=ra[1]+(x2-ra[0])*Math.tan(g*Math.PI/180),dy=j*.9;D.push(g);
      s+=`<path d="M${vao[0].toFixed(1)} ${vao[1].toFixed(1)}L${ra[0].toFixed(1)} ${(ra[1]+dy).toFixed(1)}L${x2} ${y2.toFixed(1)}" style="stroke:${m};stroke-width:3;fill:none"/>`});
    s+=lT(328,60,328,300,'t')+lC(306,52,'màn');
    return{svg:s+lD(338,k?`Trên màn: một vệt màu ${LK_MAU[k-1][0]}`:'Trên màn: dải màu từ đỏ đến tím','ink',17)+lD(366,'Đỏ lệch ít nhất, tím lệch nhiều nhất','pen',15)+`<text x="14" y="392">Mọi tia ló đều lệch về phía đáy lăng kính.</text>`,
      chu:k?'Ánh sáng <b>đơn sắc</b> qua lăng kính chỉ bị lệch, không tách thành màu khác.':'Ánh sáng trắng là hỗn hợp nhiều màu. Chiết suất với mỗi màu khác nhau nên chúng <b>tách ra</b>.'}},
  tt:[['Làm dải màu trải rộng nhất.',(A,k)=>A===50&&!k],['Chỉ cho ánh sáng đỏ đi qua.',(A,k)=>k===1],['Chỉ cho ánh sáng tím đi qua, so vị trí vệt sáng với ánh sáng đỏ.',(A,k)=>k===7]]});
