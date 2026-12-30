/* Dao động điều hoà là hình chiếu của chuyển động tròn đều, T = 2 s */
moPhong({a:4,x:.3,dap:[[4,1],[4,1.5],[5,1.5]],oa:v=>v+' cm',ox:v=>simSo(v)+' s',
  ve(A,t){const X=175,Y=122,k=17,R=A*k,g=180*t,[c,s]=simD(g),px=X+R*c,py=Y+R*s,x=A*c,G=44,H=306,kt=68,kx=8,pha=((g%360)+360)%360;
    let l='';for(let i=1;i<=4;i++)l+=lT(G+i*kt,H-52,G+i*kt,H+52)+`<text x="${G+i*kt+3}" y="${H+15}">${i}</text>`;
    return{svg:lT(X-R-14,Y,X+R+14,Y,'t')+`<circle class="l" style="stroke:var(--muted)" cx="${X}" cy="${Y}" r="${R}"/>`+lT(X,Y,px,py,'c')+(t%2?`<path class="d" d="${simCung(X,Y,22,0,pha)}"/>`:'')+lT(px,py,px,Y,'t',lK)+`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="6" fill="var(--accent)"/>`+lC(X+(R+18)*c,Y+(R+10)*s+(s>0?6:2),'M','accent')+`<circle cx="${px.toFixed(1)}" cy="${Y}" r="7" fill="var(--pen)"/>`
        +l+lT(G,H,G+4*kt+16,H,'t')+lT(G,H+54,G,H-56,'t')+`<text x="${G-6}" y="${H-A*kx+4}" text-anchor="end">${A}</text><text x="${G-6}" y="${H+A*kx+4}" text-anchor="end">−${A}</text><text x="${G+6}" y="${H-54}">x (cm)</text><text x="346" y="${H-8}" text-anchor="end">t (s)</text>`
        +lDt(v=>A*Math.cos(Math.PI*v),0,4,v=>G+v*kt,v=>H-v*kx,'t')+(t?lDt(v=>A*Math.cos(Math.PI*v),0,t,v=>G+v*kt,v=>H-v*kx,'p'):'')+`<circle cx="${G+t*kt}" cy="${(H-x*kx).toFixed(1)}" r="6" fill="var(--pen)"/>`
        +lD(388,`Pha: π · ${simSo(t)} = ${t?simSo(t)+'π':0} rad (${simSo(g,0)}°)`,'ok',14)+lD(414,`Li độ: x = ${A}cos(${t?simSo(t)+'π':0}) ${xx(x,2)} ${simSo(x,2)} cm`,'pen',16),
      chu:gan(Math.abs(c),1)?'Vật đang ở <b>biên</b>: dừng tức thời rồi đổi chiều.':gan(c,0)?'Vật qua <b>vị trí cân bằng</b>, lúc này chạy nhanh nhất.':s<0?'M ở nửa trên đường tròn: vật đi theo <b>chiều âm</b>.':'M ở nửa dưới đường tròn: vật đi theo <b>chiều dương</b>.'}},
  tt:[['Đưa vật tới biên âm.',(A,t)=>gan(t%2,1)],['Tìm lúc vật qua vị trí cân bằng theo chiều dương.',(A,t)=>gan(t%2,1.5)],['Chọn biên độ để vật dao động trên đoạn thẳng dài 10 cm.',A=>A===5]]});
