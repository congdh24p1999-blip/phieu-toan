/* Hai đường thẳng: vuong (cắt nhau, xoay) hoặc song (cách nhau, nghiêng) */
if(BIEN==='vuong')moPhong({a:0,x:60,dap:[[0,90],[30,90],[0,120]],oa:v=>v+'°',ox:v=>v+'°',
  ve(q,g){const c=[175,195],D=(d,k)=>[c[0]+k*Math.cos(d*Math.PI/180),c[1]-k*Math.sin(d*Math.PI/180)],V=g===90,F=p=>p.map(v=>v.toFixed(1)).join(' ');
    let s=tL(...D(q,155),...D(q+180,155))+tL(...D(q+g,155),...D(q+g+180,155),'p')+(V?`<path d="M${F(D(q,20))}L${F(D(q+45,28.3))}L${F(D(q+90,20))}" class="d"/>`:`<path d="M${F(D(q,30))}A30 30 0 0 0 ${F(D(q+g,30))}" class="d"/>`);
    s+=tT(D(q+g/2,60)[0],D(q+g/2,60)[1]+5,g+'°')+tT(D(q+g/2+90,60)[0],D(q+g/2+90,60)[1]+5,180-g+'°','')+[['A',q+180],['B',q],['C',q+g],['D',q+g+180]].map(([t,d])=>tT(D(d+5,150)[0],D(d+5,150)[1]+5,t)).join('');
    return{svg:s+tT(175,400,V?'Vuông góc':'Không vuông góc'),chu:V?'AB và CD <b>vuông góc</b> với nhau, tạo thành 4 góc vuông.':`AB và CD cắt nhau nhưng <b>không vuông góc</b>: có góc ${g}° và góc ${180-g}°.`}},
  tt:[['Tạo hai đường thẳng vuông góc.',(q,g)=>g===90],['Xoay cả hình 30° mà hai đường thẳng vẫn vuông góc.',(q,g)=>g===90&&q===30],['Tạo góc 120°. Góc bên cạnh nó bao nhiêu độ?',(q,g)=>g===120]]});
else moPhong({a:3,x:5,dap:[[3,0],[5,0],[3,10]],oa:v=>v+' cm',ox:v=>v?`${Math.abs(v)}° ${v>0?'lên trên':'xuống dưới'}`:'0°',
  ve(k,g){const m=130+k*28,t=Math.tan(g*Math.PI/180),y=x=>m-(x-175)*t;let s=tL(12,130,338,130)+tL(12,y(12),338,y(338),'p')+tT(24,118,'A')+tT(326,118,'B')+tT(24,y(24)+24,'C')+tT(326,y(326)+24,'D');
    const L=(y(60)-130)/28,R=(y(290)-130)/28,cat=L<=0||R<=0;if(!cat)for(const [x,v] of [[60,L],[290,R]])s+=tL(x,132,x,y(x)-2,'d','style="stroke-width:1.8" stroke-dasharray="5 4"')+tT(x+(x<175?34:-34),(130+y(x))/2+5,tN(v,1)+' cm','');
    return{svg:s+tT(175,360,g?'Không song song':'Song song'),chu:g?`Hai đường thẳng gần nhau dần về phía ${g>0?'phải':'trái'}, kéo dài thì sẽ <b>cắt nhau</b>.`:`Chỗ nào AB cũng cách CD ${k} cm. AB và CD <b>song song</b>, kéo dài mãi không cắt nhau.`}},
  tt:[['Tạo hai đường thẳng song song.',(k,g)=>g===0],['Tạo hai đường thẳng song song cách nhau 5 cm.',(k,g)=>g===0&&k===5],['Tạo hai đường thẳng cắt nhau ở phía bên phải.',(k,g)=>g>0]]});
